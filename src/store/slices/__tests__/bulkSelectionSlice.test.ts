import selectionReducer, {
  toggleSelect,
  selectMany,
  clearSelection,
  deleteSelected,
} from "../selectionSlice";

describe("selectionSlice", () => {
  const initialState = {
    selectedIds: [],
  };

  it("should handle initial state", () => {
    expect(selectionReducer(undefined, { type: "unknown" })).toEqual(initialState);
  });

  it("should handle toggleSelect (add)", () => {
    const actual = selectionReducer(initialState, toggleSelect("1"));
    expect(actual.selectedIds).toEqual(["1"]);
  });

  it("should handle toggleSelect (remove)", () => {
    const stateWithId = { selectedIds: ["1", "2"] };
    const actual = selectionReducer(stateWithId, toggleSelect("1"));
    expect(actual.selectedIds).toEqual(["2"]);
  });

  it("should handle selectMany", () => {
    const actual = selectionReducer(initialState, selectMany(["1", "2", "3"]));
    expect(actual.selectedIds).toEqual(["1", "2", "3"]);
  });

  it("should handle selectMany with existing IDs (unique only)", () => {
    const stateWithId = { selectedIds: ["1"] };
    const actual = selectionReducer(stateWithId, selectMany(["1", "2"]));
    expect(actual.selectedIds).toEqual(["1", "2"]);
  });

  it("should handle clearSelection", () => {
    const stateWithIds = { selectedIds: ["1", "2"] };
    const actual = selectionReducer(stateWithIds, clearSelection());
    expect(actual.selectedIds).toEqual([]);
  });

  it("should handle deleteSelected (clears selection)", () => {
    const stateWithIds = { selectedIds: ["1", "2"] };
    const actual = selectionReducer(stateWithIds, deleteSelected());
    expect(actual.selectedIds).toEqual([]);
  });
});
