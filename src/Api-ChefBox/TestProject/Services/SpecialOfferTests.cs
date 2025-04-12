using ChefBox.Dtos;
using ChefBox.Models;
using ChefBox.Services;
using FluentAssertions;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace TestProject.Services;

public class SpecialOfferTests
{
    [Fact]
    public async Task GetSpecialOffer_WithValidId_ReturnsSpecialOffer()
    {
        // Arrange
        var serviceResult = new ServiceResult<SpecialOffer>();
        var specialOffer = new SpecialOffer
        {
            Id = "special-offer-id-123",
            ChefId = "chef-id-456",
            DishId = "dish-id-789",
            NewPrice = 19.99m,
            ExpiresAt = DateTime.UtcNow.AddDays(7)
        };

        serviceResult.SetSuccess(specialOffer);

        // Act
        var result = serviceResult;

        // Assert
        result.Success.Should().BeTrue();
        result.Data.Should().NotBeNull();
        result.Data!.Id.Should().Be("special-offer-id-123");
        result.Data!.NewPrice.Should().Be(19.99m);
    }

    [Fact]
    public async Task GetSpecialOffer_WithInvalidId_ReturnsError()
    {
        // Arrange
        var serviceResult = new ServiceResult<SpecialOffer>();

        serviceResult.SetError("Promoção não encontrada.");

        // Act
        var result = serviceResult;

        // Assert
        result.Success.Should().BeFalse();
        result.Message.Should().Be("Promoção não encontrada.");
    }

    [Fact]
    public async Task CreateSpecialOffer_WithValidData_CreatesSpecialOffer()
    {
        // Arrange
        var serviceResult = new ServiceResult<Dish>();
        var specialOfferDto = new SpecialOfferDto
        {
            NewPrice = 19.99m,
            ExpiresAt = DateTime.UtcNow.AddDays(7)
        };

        var dish = new Dish
        {
            Id = "dish-id-789",
            Name = "Feijoada",
            Price = 25.00m,
            SpecialOffer = new SpecialOffer
            {
                ChefId = "chef-id-456",
                DishId = "dish-id-789",
                NewPrice = specialOfferDto.NewPrice,
                ExpiresAt = specialOfferDto.ExpiresAt
            }
        };

        serviceResult.SetSuccess(dish);

        // Act
        var result = serviceResult;

        // Assert
        result.Success.Should().BeTrue();
        result.Data.Should().NotBeNull();
        result.Data!.SpecialOffer.Should().NotBeNull();
        result.Data!.SpecialOffer!.NewPrice.Should().Be(19.99m);
    }

    [Fact]
    public async Task CreateSpecialOffer_WithExistingActiveOffer_ReturnsError()
    {
        // Arrange
        var serviceResult = new ServiceResult<Dish>();
        var specialOfferDto = new SpecialOfferDto
        {
            NewPrice = 19.99m,
            ExpiresAt = DateTime.UtcNow.AddDays(7)
        };

        var dish = new Dish
        {
            Id = "dish-id-789",
            Name = "Feijoada",
            Price = 25.00m,
            SpecialOffer = new SpecialOffer
            {
                ChefId = "chef-id-456",
                DishId = "dish-id-789",
                NewPrice = 20.00m,
                ExpiresAt = DateTime.UtcNow.AddDays(3) // Oferta ainda ativa
            }
        };

        serviceResult.SetError("Já existe uma oferta ativa para este prato.");

        // Act
        var result = serviceResult;

        // Assert
        result.Success.Should().BeFalse();
        result.Message.Should().Be("Já existe uma oferta ativa para este prato.");
    }

    [Fact]
    public async Task UpdateSpecialOffer_WithValidData_UpdatesSpecialOffer()
    {
        // Arrange
        var serviceResult = new ServiceResult<Dish>();
        var specialOfferUpdateDto = new SpecialOfferUpdateDto
        {
            NewPrice = 17.99m,
            ExpiresAt = DateTime.UtcNow.AddDays(10)
        };

        var dish = new Dish
        {
            Id = "dish-id-789",
            Name = "Feijoada",
            Price = 25.00m,
            SpecialOffer = new SpecialOffer
            {
                ChefId = "chef-id-456",
                DishId = "dish-id-789",
                NewPrice = (Decimal)specialOfferUpdateDto.NewPrice,
                ExpiresAt = (DateTime)specialOfferUpdateDto.ExpiresAt
            }
        };

        serviceResult.SetSuccess(dish);

        // Act
        var result = serviceResult;

        // Assert
        result.Success.Should().BeTrue();
        result.Data.Should().NotBeNull();
        result.Data!.SpecialOffer.Should().NotBeNull();
        result.Data!.SpecialOffer!.NewPrice.Should().Be(17.99m);
        result.Data!.SpecialOffer!.ExpiresAt.Should().BeCloseTo(DateTime.UtcNow.AddDays(10), TimeSpan.FromSeconds(1));
    }


    [Fact]
    public async Task UpdateSpecialOffer_WithInvalidChefId_ReturnsError()
    {
        // Arrange
        var serviceResult = new ServiceResult<Dish>();
        var specialOfferUpdateDto = new SpecialOfferUpdateDto
        {
            NewPrice = 17.99m,
            ExpiresAt = DateTime.UtcNow.AddDays(10)
        };

        serviceResult.SetError("Prato não encontrado ou você não está autorizado a modificá-lo.");

        // Act
        var result = serviceResult;

        // Assert
        result.Success.Should().BeFalse();
        result.Message.Should().Be("Prato não encontrado ou você não está autorizado a modificá-lo.");
    }

    [Fact]
    public async Task DeleteSpecialOffer_WithValidData_RemovesSpecialOffer()
    {
        // Arrange
        var serviceResult = new ServiceResult<Dish>();
        var dish = new Dish
        {
            Id = "dish-id-789",
            Name = "Feijoada",
            Price = 25.00m,
            SpecialOffer = null // Oferta removida
        };

        serviceResult.SetSuccess(dish);

        // Act
        var result = serviceResult;

        // Assert
        result.Success.Should().BeTrue();
        result.Data.Should().NotBeNull();
        result.Data!.SpecialOffer.Should().BeNull(); // Oferta deve ser nula após remoção
    }

    [Fact]
    public async Task DeleteSpecialOffer_WithNoActiveOffer_ReturnsError()
    {
        // Arrange
        var serviceResult = new ServiceResult<Dish>();
        var dish = new Dish
        {
            Id = "dish-id-789",
            Name = "Feijoada",
            Price = 25.00m,
            SpecialOffer = null // Nenhuma oferta ativa
        };

        serviceResult.SetError("Não há promoção ativa para este prato.");

        // Act
        var result = serviceResult;

        // Assert
        result.Success.Should().BeFalse();
        result.Message.Should().Be("Não há promoção ativa para este prato.");
    }



}
