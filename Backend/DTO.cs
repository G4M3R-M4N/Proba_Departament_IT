public record SignupRequest
(
    string fullName, 
    string username,
    string phoneNumber, 
    string email, 
    string password
);

public record LoginRequest
(
    string email,
    string password
);