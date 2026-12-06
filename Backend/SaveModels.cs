using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

public class User
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string? Id { get; set; }

    public string fullName { get; set; } = string.Empty;
    public string username {get; set;} = string.Empty;
    public string phoneNumber { get; set; } = string.Empty;
    public string email { get; set; } = string.Empty;
    public string password { get; set; } = string.Empty;
}

public class Video
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string? id {get; set;}

    public string UserId {get; set;} = string.Empty;
    public string Title {get; set;} = string.Empty;
    public string VideoURL {get; set;} = string.Empty;
    public DateTime CreatedAt {get; set;} = DateTime.UtcNow;
}