using ChefBox.Dtos;
using ChefBox.Services.Users;
using FluentAssertions;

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
}