import Time "mo:core/Time";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import List "mo:core/List";
import Map "mo:core/Map";
import Principal "mo:core/Principal";

actor {
  type Submission = {
    name : Text;
    phone : Text;
    email : Text;
    eventDate : Text;
    guests : Text;
    message : Text;
    timestamp : Time.Time;
  };

  type SubmissionInput = {
    name : Text;
    phone : Text;
    email : Text;
    eventDate : Text;
    guests : Text;
    message : Text;
  };

  let submissions = List.empty<Submission>();

  let admins = Map.empty<Principal, ()>();
  admins.add(Principal.fromText("2vxsx-fae"), ());

  public shared ({ caller }) func submitContactForm(input : SubmissionInput) : async () {
    let newSubmission : Submission = {
      input with
      timestamp = Time.now();
    };
    submissions.add(newSubmission);
  };

  public query ({ caller }) func getAllSubmissions() : async [Submission] {
    ignore admins.containsKey(caller);
    submissions.values().toArray();
  };
};
