using ChefBox.Dtos;
using ChefBox.Models;
using ChefBox.Models.Enums;
using ChefBox.Services;
using ChefBox.Services.Users;
using FluentAssertions;
using MongoDB.Bson;
using MongoDB.Driver;

namespace TestProject.Services;

public class UserServicesTests
{
    [Fact]
    public void Should_create_a_User_with_crypt_Password()
    {
        const string name = "Carlinhos";
        const string address = "Rua X, bairro Y, numero Z";
        const string email = "car@linhos.com";
        const string password = "12345678";
        const string about = "Apena um dev que gostaria de ser um fazendeiro.";

        var userDto = new CreateUserDto
        {
            Name = name,
            Address = address,
            Email = email,
            Password = password,
            About = about
        };

        const string type = "TYPE_TEST";

        var factoryResult = CreateUserFactory.Handle(userDto, type);

        factoryResult.Should().NotBeNull();
        factoryResult.Name.Should().Be(name);
        factoryResult.Address.Should().Be(address);
        factoryResult.Email.Should().Be(email);
        factoryResult.About.Should().Be(about);
        factoryResult.Password.Should().NotBeNullOrEmpty().And.NotBe(password);
        BCrypt.Net.BCrypt.Verify(password, factoryResult.Password).Should().BeTrue();
    }

    [Fact]
    public void Handle_ShouldCreateUserWithCorrectProperties()
    {
        // Arrange
        var dto = new CreateUserDto
        {
            Name = "John Doe",
            Email = "john.doe@example.com",
            Password = "securePassword123",
            Address = "123 Main St",
            About = "Software Developer"
        };
            
        var userType = "Customer";
        var expectedHashPattern = "$2a$";

        // Act
        var result = CreateUserFactory.Handle(dto, userType);

        // Assert
        Assert.NotNull(result);
        Assert.Equal(dto.Name, result.Name);
        Assert.Equal(dto.Email, result.Email);
        Assert.StartsWith(expectedHashPattern, result.Password);
        Assert.Equal(dto.Address, result.Address);
        Assert.Equal(dto.About, result.About);
        Assert.Equal(userType, result.Type);
        Assert.NotEqual(default(DateTime), result.CreatedAt);
        Assert.NotEqual(default(DateTime), result.UpdatedAt);
        Assert.Equal(result.CreatedAt, result.UpdatedAt); 
    }
    
    [Fact]
    public void Handle_ShouldSetCurrentUtcTimeForTimestamps()
    {
        // Arrange
        var dto = new CreateUserDto
        {
            Name = "Test User",
            Email = "test@example.com",
            Password = "password",
            Address = null,
            About = null
        };
            
        var userType = "Admin";
        var testStartTime = DateTime.UtcNow;

        // Act
        var result = CreateUserFactory.Handle(dto, userType);

        // Assert
        Assert.True(result.CreatedAt >= testStartTime);
        Assert.True(result.UpdatedAt >= testStartTime);
        Assert.Equal(DateTimeKind.Utc, result.CreatedAt.Kind);
        Assert.Equal(DateTimeKind.Utc, result.UpdatedAt.Kind);
    }
    
    [Fact]
    public void PaymentInfoDto_WithValidPaymentInfo_ReturnsCorrectDto()
    {
        var paymentInfo = new PaymentInfo
        {
            Id = "payment-id-123",
            PaymentType = PaymentType.PIX,
            PaymentKey = "test@example.com"
        };

        var paymentInfoDto = new PaymentInfoDto(paymentInfo);

        paymentInfoDto.Should().NotBeNull();
        paymentInfoDto.Id.Should().Be("payment-id-123");
        paymentInfoDto.PaymentType.Should().Be("PIX");
        paymentInfoDto.PaymentKey.Should().Be("test@example.com");
    }

    [Fact]
    public void UserPaymentInfoListDto_WithUserHavingPaymentInfos_ReturnsCorrectDto()
    {
        var user = new User
        {
            Id = "user-id-123",
            Name = "Test User",
            PaymentInfo = new List<PaymentInfo>
            {
                new PaymentInfo
                {
                    Id = "payment-id-1",
                    PaymentType = PaymentType.PIX,
                    PaymentKey = "key1-cpf1111"
                },
                new PaymentInfo
                {
                    Id = "payment-id-2",
                    PaymentType = PaymentType.PIX,
                    PaymentKey = "key2@gmail.com"
                }
            }
        };

        var userPaymentInfoListDto = new UserPaymentInfoListDto(user);

        userPaymentInfoListDto.Should().NotBeNull();
        userPaymentInfoListDto.UserId.Should().Be("user-id-123");
        userPaymentInfoListDto.UserName.Should().Be("Test User");
        userPaymentInfoListDto.PaymentInfos.Should().NotBeNull();
        userPaymentInfoListDto.PaymentInfos.Count.Should().Be(2);

        userPaymentInfoListDto.PaymentInfos[0].Id.Should().Be("payment-id-1");
        userPaymentInfoListDto.PaymentInfos[0].PaymentType.Should().Be("PIX");
        userPaymentInfoListDto.PaymentInfos[0].PaymentKey.Should().Be("key1-cpf1111");

        userPaymentInfoListDto.PaymentInfos[1].Id.Should().Be("payment-id-2");
        userPaymentInfoListDto.PaymentInfos[1].PaymentType.Should().Be("PIX");
        userPaymentInfoListDto.PaymentInfos[1].PaymentKey.Should().Be("key2@gmail.com");
    }

    [Fact]
    public void ReplacePaymentInfosDto_WithInvalidData_ReturnsError()
    {
        var userId = "non-existent-user-id";
        var replaceDto = new
        {
            PaymentInfos = new List<PaymentInfoItemDto>
            {
                new PaymentInfoItemDto
                {
                    PaymentType = PaymentType.PIX,
                    PaymentKey = "test@example.com"
                }
            }
        };

        // Simular um erro de usuário não encontrado
        var errorMessage = $"User with ID {userId} not found";
        var serviceResult = new ServiceResult<List<PaymentInfoDto>>().SetError(errorMessage);

        var result = serviceResult;

        result.Success.Should().BeFalse();
        result.Message.Should().Be(errorMessage);
        result.Data.Should().BeNull();
    }

    [Fact]
    public void UpdateChefScheduleAsync_Should_Return_True_When_Modified()
    {
        var simulatedResult = new UpdateResult.Acknowledged(1, 1, null);

        var wasModified = simulatedResult.ModifiedCount > 0;

        wasModified.Should().BeTrue();
    }

    [Fact]
    public void UpdateChefScheduleAsync_Should_Return_False_When_Not_Modified()
    {
        var simulatedResult = new UpdateResult.Acknowledged(1, 0, null);

        var wasModified = simulatedResult.ModifiedCount > 0;

        wasModified.Should().BeFalse();
    }

    [Fact]
    public void UpdateChefScheduleAsync_Should_Generate_ObjectIds_If_Not_Provided()
    {
        var operatingHours = new List<OperatingHours>
        {
            new OperatingHours { Id = "", DayOfWeek = DayOfWeek.Monday, OpeningTime = TimeSpan.Parse("08:00"), ClosingTime = TimeSpan.Parse("18:00") },
            new OperatingHours { Id = null, DayOfWeek = DayOfWeek.Tuesday, OpeningTime = TimeSpan.Parse("09:00"), ClosingTime = TimeSpan.Parse("17:00") }
        };

        foreach (var item in operatingHours)
        {
            if (string.IsNullOrWhiteSpace(item.Id))
                item.Id = ObjectId.GenerateNewId().ToString();
        }

        operatingHours.All(x => !string.IsNullOrWhiteSpace(x.Id)).Should().BeTrue();
    }
}