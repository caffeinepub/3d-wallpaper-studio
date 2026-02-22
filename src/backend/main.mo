import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";

actor {
  type WallpaperPreset = Blob;

  let presets = Map.empty<Principal, WallpaperPreset>();

  public shared ({ caller }) func storePreset(preset : WallpaperPreset) : async () {
    if (presets.containsKey(caller)) {
      Runtime.trap("Preset already exists.");
    };
    presets.add(caller, preset);
  };

  public query ({ caller }) func getPreset() : async WallpaperPreset {
    switch (presets.get(caller)) {
      case (null) {
        Runtime.trap("Preset does not exist.");
      };
      case (?preset) { preset };
    };
  };

  public query ({ caller }) func isPresetStored() : async Bool {
    presets.containsKey(caller);
  };

  public query ({ caller }) func isPresetStoredFor(presetOwner : Principal) : async Bool {
    presets.containsKey(presetOwner);
  };

  public query ({ caller }) func getAllPresetOwners() : async [Principal] {
    presets.keys().toArray();
  };
};
