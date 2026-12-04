public record SignupRequest
(
    string fullName, 
    string phoneNumber, 
    string email, 
    string password
);

public record LoginRequest
(
    string email,
    string password
);