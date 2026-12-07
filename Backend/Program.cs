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
var videosCollection = database.GetCollection<Video>("Videos");

var app = builder.Build();
app.UseCors("AllowReact");

app.MapPost("/signup", async (SignupRequest data) =>
{
    if(string.IsNullOrWhiteSpace(data.fullName) || string.IsNullOrWhiteSpace(data.username)
    || string.IsNullOrWhiteSpace(data.phoneNumber) || string.IsNullOrWhiteSpace(data.email)
    || string.IsNullOrWhiteSpace(data.password))
    {
        return Results.BadRequest(new {message = "Toate campurile sunt obligatorii"});
    }

    if(!data.email.Contains("@") && !data.email.Contains("."))
        return Results.BadRequest(new {message = "Introdu un email valid"});
    if(data.password.Length < 8)
        return Results.BadRequest(new {message = "Parola trebuie sa aiba minim 8 caractere"});

    if (await usersCollection.Find(u => u.username == data.username).AnyAsync())
        return Results.Conflict(new { message = "Acest username este deja folosit" });

    if (await usersCollection.Find(u => u.email == data.email).AnyAsync())
        return Results.Conflict(new { message = "Există deja un cont cu acest email" });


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

app.MapGet("/users/{id}/videos", async (string id) =>
{
    var userVideos = await videosCollection.Find(v => v.UserId == id).SortByDescending(v => v.CreatedAt).ToListAsync();
    return Results.Ok(userVideos);
});

app.MapGet("/users/search", async (string? query) =>
{
    if (string.IsNullOrWhiteSpace(query))
        return Results.Ok(new List<object>());

    var safeQuery = System.Text.RegularExpressions.Regex.Escape(query.Trim());
    var regex = new MongoDB.Bson.BsonRegularExpression(safeQuery, "i");

    var filter = Builders<User>.Filter.Regex(u => u.username, regex);

    var users = await usersCollection
        .Find(filter)
        .Limit(10)
        .ToListAsync();

    var results = users.Select(u => new
    {
        id = u.Id,
        username = u.username
    });

    return Results.Ok(results);
});

app.MapPost("/videos", async (HttpRequest request) =>
{
   var form = await request.ReadFormAsync();
   var file = form.Files["video"];
   var userId = form["userID"].ToString();
   var title = form["title"].ToString();

   if(file == null || file.Length == 0 || string.IsNullOrWhiteSpace(userId))
    {
        return Results.BadRequest(new {message = "Nu ai incarcat un video"});
    } 

    var uploadsFolder = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "uploads");
    Directory.CreateDirectory(uploadsFolder);

    var uniqueFileName = $"{Guid.NewGuid()}{Path.GetExtension(file.FileName)}";
    var filePath = Path.Combine(uploadsFolder, uniqueFileName);

    using (var stream = new FileStream(filePath, FileMode.Create))
    {
        await file.CopyToAsync(stream);
    }

    var newVideo = new Video
    {
        UserId = userId,
        Title = title,
        VideoURL = $"/uploads/{uniqueFileName}",
        CreatedAt = DateTime.UtcNow
    };

    await videosCollection.InsertOneAsync(newVideo);
    return Results.Ok(newVideo);
}).DisableAntiforgery();

app.UseStaticFiles();
app.Run("http://localhost:2007");