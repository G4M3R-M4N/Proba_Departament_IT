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

app.MapPost("/signup", async (SignupRequest data) =>
{
    if(string.IsNullOrWhiteSpace(data.email) || string.IsNullOrWhiteSpace(data.password) 
    || string.IsNullOrWhiteSpace(data.fullName) || string.IsNullOrWhiteSpace(data.phoneNumber))
    {
        return Results.BadRequest(new {message  = "Toate campurile sunt obligatorii"});
    }

    var existingUser = await usersCollection.Find(u => u.email == data.email).FirstOrDefaultAsync();
    if(existingUser != null)
    {
        return Results.Conflict(new {message = "Exista deja un cont cu acest email"});
    }
    existingUser = await usersCollection.Find(u => u.username == data.username).FirstOrDefaultAsync();
    if(existingUser != null)
    {
        return Results.Conflict(new {message = "Exista deja un cont cu acest username"});
    }

    var newUser = new User
    {
        fullName = data.fullName,
        username = data.username,
        phoneNumber = data.phoneNumber,
        email = data.email,
        password = BCrypt.Net.BCrypt.HashPassword(data.password)
    };

    await usersCollection.InsertOneAsync(newUser);
    return Results.Ok(new {message = "Cont creat!"});
});

app.MapPost("/login", async(LoginRequest data) =>
{
    if(string.IsNullOrWhiteSpace(data.email) || string.IsNullOrWhiteSpace(data.password))
    {
        return Results.BadRequest(new {message = "Completeaza parola"});
    }

    var user = await usersCollection.Find(u => u.email == data.email).FirstOrDefaultAsync();
    if(user == null || !BCrypt.Net.BCrypt.Verify(data.password, user.password))
    {
        return Results.Json(new {message = "Nu exista acel utilizator!"}, statusCode: 401);
    }

    return Results.Ok(
        new
        {
            message = "Autentificat",
            user = new
            {
                id = user.Id,
                fullName = user.fullName,
                email = user.email
            }
        }
    );
});

app.MapGet("/users/{id}", async (string id) =>
{
    if(!MongoDB.Bson.ObjectId.TryParse(id, out _))
    {
        return Results.BadRequest(new {message = "ID invalid"});
    }

    var user = await usersCollection.Find(u => u.Id == id).FirstOrDefaultAsync();

    if(user == null)
    {
        return Results.NotFound(new {message = "Utilizatorul nu exista"});
    }

    return Results.Ok(
        new
        {
            fullName = user.fullName,
            username = user.username,
            id = user.Id,
            email = user.email
        });
});

app.Run("http://localhost:2007");