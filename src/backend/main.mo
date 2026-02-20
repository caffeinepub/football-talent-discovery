import Array "mo:core/Array";
import Text "mo:core/Text";
import Order "mo:core/Order";
import List "mo:core/List";
import Map "mo:core/Map";
import Set "mo:core/Set";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";

actor {
  public type Position = {
    #goalkeeper;
    #defender;
    #midfielder;
    #forward;
  };

  public type Player = {
    id : Principal;
    fullName : Text;
    photoUrl : Text;
    position : Position;
    age : Nat;
    nationality : Text;
    rating : Nat;
  };

  public type ScoutingReport = {
    playerId : Principal;
    scoutId : Principal;
    evaluation : Text;
  };

  public type PlayerFilters = {
    position : ?Position;
    minAge : ?Nat;
    maxAge : ?Nat;
    nationality : ?Text;
    minRating : ?Nat;
    maxRating : ?Nat;
  };

  module Player {
    public func compareByRating(a : Player, b : Player) : Order.Order {
      Nat.compare(b.rating, a.rating);
    };

    public func compareByAge(a : Player, b : Player) : Order.Order {
      Nat.compare(a.age, b.age);
    };

    public func compareByNationality(a : Player, b : Player) : Order.Order {
      Text.compare(a.nationality, b.nationality);
    };
  };

  let players = Map.empty<Principal, Player>();
  let newsletters = Set.empty<Text>();
  var totalScouts = 0;

  public shared ({ caller }) func addPlayer(player : Player) : async () {
    players.add(player.id, player);
  };

  public shared ({ caller }) func registerScout() : async () {
    totalScouts += 1;
  };

  public query ({ caller }) func getTotalPlayerCount() : async Nat {
    players.size();
  };

  public query ({ caller }) func getTotalScoutCount() : async Nat {
    totalScouts;
  };

  public query ({ caller }) func getFeaturedPlayers() : async [Player] {
    let sortedPlayers = players.values().toArray().sort(Player.compareByRating);
    sortedPlayers.sliceToArray(0, if (sortedPlayers.size() < 5) { sortedPlayers.size() } else { 5 });
  };

  func matchesFilters(player : Player, filters : PlayerFilters) : Bool {
    switch (filters.position, filters.minAge, filters.maxAge, filters.nationality, filters.minRating, filters.maxRating) {
      case (
        ?filterPosition,
        ?minAge,
        ?maxAge,
        ?filterNationality,
        ?minRating,
        ?maxRating,
      ) {
        player.position == filterPosition and player.age >= minAge and player.age <= maxAge and Text.equal(player.nationality, filterNationality) and player.rating >= minRating and player.rating <= maxRating;
      };
      case (_) { true };
    };
  };

  public query ({ caller }) func getFilteredPlayers(filters : PlayerFilters) : async [Player] {
    players.values().toArray().filter(func(player) { matchesFilters(player, filters) });
  };

  public query ({ caller }) func getPlayersSortedByAge() : async [Player] {
    players.values().toArray().sort(Player.compareByAge);
  };

  public query ({ caller }) func getPlayersSortedByNationality() : async [Player] {
    players.values().toArray().sort(Player.compareByNationality);
  };

  public shared ({ caller }) func subscribeNewsletter(email : Text) : async () {
    newsletters.add(email);
  };

  public query ({ caller }) func getTotalNewsletterSubscribers() : async Nat {
    newsletters.size();
  };
};
