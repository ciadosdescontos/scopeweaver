package server

import (
	"context"
	"encoding/json"
	"github.com/cskwork/scopeweaver/db"
	"github.com/cskwork/scopeweaver/internal/dbtest"
	"github.com/cskwork/scopeweaver/locale"
	"strconv"
	"strings"
	"testing"
)

func TestPortugueseTaskLocaleRemainsDurable(t *testing.T) {
	database, err := db.Open(dbtest.DSN(t))
	if err != nil {
		t.Fatal(err)
	}
	defer database.Close()
	previous := locale.ServerDefault()
	defer locale.SetServerDefault(previous)
	locale.SetServerDefault(locale.PtBR)
	tasks := make(map[locale.Lang]string)
	for _, language := range []locale.Lang{locale.PtBR, ""} {
		task, err := database.CreateTaskWithOptions("locale test", "fixture", db.TaskCreateOptions{Language: language})
		if err != nil {
			t.Fatal(err)
		}
		defer database.DeleteTask(task.ID)
		tasks[language] = strconv.FormatInt(task.ID, 10)
	}
	locale.SetServerDefault(locale.En)
	for language, id := range tasks {
		want := language
		if want == "" {
			want = locale.En
		}
		if got := taskLanguage(database, id); got != want {
			t.Errorf("stored %q: resolved %q, want %q", language, got, want)
		}
	}
}

func TestSpawnTaskInheritsRunOrParentLanguage(t *testing.T) {
	dbtest.DSN(t) // skip unless ARTEX_TEST_DSN points at a throwaway DB
	previousDefault := locale.ServerDefault()
	defer locale.SetServerDefault(previousDefault)
	m, err := NewManager(t.TempDir(), "")
	if err != nil {
		t.Skipf("isolated PostgreSQL unavailable: %v", err)
	}
	defer m.Close()
	parent, err := m.CreateTaskWithOptions("locale parent", "no network target", db.TaskCreateOptions{Language: locale.Ko})
	if err != nil {
		t.Fatal(err)
	}
	parentID, _ := strconv.ParseInt(parent.ID, 10, 64)
	defer m.pg.DeleteTask(parentID)
	s := newAdmissionTestServer(m, func(*Task) bool { return false })
	for _, tc := range []struct {
		name string
		ctx  context.Context
		want locale.Lang
	}{{"parent", context.Background(), locale.Ko}, {"run", locale.WithLang(context.Background(), locale.En), locale.En}, {"chinese", locale.WithLang(context.Background(), locale.ZhHans), locale.ZhHans}} {
		input, _ := json.Marshal(map[string]any{"description": "locale child " + tc.name, "goal": "no network target", "parent_ref": parent.ID})
		result, err := s.toolSpawnTask().Call(tc.ctx, input, nil)
		if err != nil || result.IsError {
			t.Fatalf("spawn %s: %v %s", tc.name, err, result.Flatten())
		}
		childID := strings.TrimPrefix(result.Flatten(), "task created: ")
		id, parseErr := strconv.ParseInt(childID, 10, 64)
		if parseErr != nil {
			t.Fatal(parseErr)
		}
		defer m.pg.DeleteTask(id)
		if got := taskLanguage(m.pg, childID); got != tc.want {
			t.Fatalf("%s language=%s want %s", tc.name, got, tc.want)
		}
	}
}
