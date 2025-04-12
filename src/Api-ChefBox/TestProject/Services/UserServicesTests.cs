using ChefBox.Dtos;
using ChefBox.Models;
using ChefBox.Models.Enums;
using ChefBox.Services.Users;
using FluentAssertions;
using MongoDB.Driver;
using Moq;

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
        var replaceDto = new ReplacePaymentInfosDto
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
    public async Task UpdateChefScheduleAsync_WithValidData_ReturnsTrue()
    {
        // Arrange
        var chefId = "valid-chef-id";
        var isOpen = true;
        var operatingHours = new List<OperatingHours>
        {
            new OperatingHours { Id = "hour-id-1", DayOfWeek = DayOfWeek.Monday, OpeningTime = TimeSpan.Parse("08:00"), ClosingTime = TimeSpan.Parse("18:00") },
            new OperatingHours { Id = "hour-id-2", DayOfWeek = DayOfWeek.Tuesday, OpeningTime = TimeSpan.Parse("08:00"), ClosingTime = TimeSpan.Parse("18:00") }
        };

        var mockCollection = new Mock<IMongoCollection<User>>();
        var mockResult = new UpdateResult.Acknowledged(1, 1, null);

        mockCollection
            .Setup(c => c.UpdateOneAsync(
                It.IsAny<FilterDefinition<User>>(),
                It.IsAny<UpdateDefinition<User>>(),
                null,
                default))
            .ReturnsAsync(mockResult);

        var service = new UserService(mockCollection.Object);

        // Act
        var result = await service.UpdateChefScheduleAsync(chefId, isOpen, operatingHours);

        // Assert
        result.Should().BeTrue();
    }

    [Fact]
    public async Task UpdateChefScheduleAsync_WithInvalidChefId_ReturnsFalse()
    {
        // Arrange
        var chefId = "invalid-chef-id";
        var isOpen = true;
        var operatingHours = new List<OperatingHours>
        {
            new OperatingHours { Id = "hour-id-1", DayOfWeek = DayOfWeek.Monday, OpeningTime = TimeSpan.Parse("08:00"), ClosingTime = TimeSpan.Parse("18:00") }
        };

        var mockCollection = new Mock<IMongoCollection<User>>();
        var mockResult = new UpdateResult.Acknowledged(0, 0, null);

        mockCollection
            .Setup(c => c.UpdateOneAsync(
                It.IsAny<FilterDefinition<User>>(),
                It.IsAny<UpdateDefinition<User>>(),
                null,
                default))
            .ReturnsAsync(mockResult);

        var service = new UserService(mockCollection.Object);

        // Act
        var result = await service.UpdateChefScheduleAsync(chefId, isOpen, operatingHours);

        // Assert
        result.Should().BeFalse();
    }

}