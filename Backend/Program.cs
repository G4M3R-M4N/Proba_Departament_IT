using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using MongoDB.Driver;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReact", policy =>
    {
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var mongoClient = new MongoClient("mongodb+srv://TopMan07:tintin2007@departamentit.odurb3c.mongodb.net/");
var database = mongoClient.GetDatabase("DepartamentIT");
var usersCollection = database.GetCollection<User>("Users");

var app = builder.Build();
app.UseCors("AllowReact");

app.Map("/signup", async (SignupRequest data) =>
{
    if(string.IsNullOrWhiteSpace(data.email) || string.IsNullOrWhiteSpace(data.password) 
    || string.IsNullOrWhiteSpace(data.fullName) || string.IsNullOrWhiteSpace(data.phoneNumber))
    {
        return Results.BadRequest(new {message  = "Toate campurile sunt obligatorii"});
    }

    var existingUser = await usersCollection.Find(u => (u.email == data.email) || (u.fullName == data.fullName)).FirstOrDefaultAsync();
    if(existingUser != null)
    {
        return Results.Conflict(new {message = "Exista deja un cont cu acest email"});
    }

    var newUser = new User
    {
        fullName = data.fullName,
        phoneNumber = data.phoneNumber,
        email = data.email,
        password = BCrypt.Net.BCrypt.HashPassword(data.password)
    };

    await usersCollection.InsertOneAsync(newUser);
    return Results.Ok(new {message = "Cont creat!"});
});

app.Run("http://localhost:2007");

record SignupRequest(string fullName, string phoneNumber, string email, string password);

class User
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string? Id { get; set; }

    public string fullName { get; set; } = string.Empty;
    public string phoneNumber { get; set; } = string.Empty;
    public string email { get; set; } = string.Empty;
    public string password { get; set; } = string.Empty;

}
