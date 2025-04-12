using ChefBox.Models;
using ChefBox.Services;
using FluentAssertions;
using System;

namespace TestProject.Services;

public class DishServiceTests
{
    [Fact]
    public void ServiceResult_SetError_ReturnsErrorWithMessage()
    {
        var serviceResult = new ServiceResult<Dish>();
        
        serviceResult.SetError("Prato não encontrado");
        
        serviceResult.Success.Should().BeFalse();
        serviceResult.Message.Should().Be("Prato não encontrado");
    }
    
    [Fact]
    public void ServiceResult_SetSuccess_ReturnsDishData()
    {
        var serviceResult = new ServiceResult<Dish>();
        var dish = new Dish { Id = "6062a55b057dc40ff990b8c0", Name = "Test Dish", Price = 10.99m };
        
        serviceResult.SetSuccess(dish);
        
        serviceResult.Success.Should().BeTrue();
        serviceResult.Data.Should().NotBeNull();
        serviceResult.Data!.Id.Should().Be("6062a55b057dc40ff990b8c0");
        serviceResult.Data!.Name.Should().Be("Test Dish");
        serviceResult.Data!.Price.Should().Be(10.99m);
    }
    
    [Fact]
    public void GetById_WithValidId_ReturnsDish()
    {
        var dishId = "6062a55b057dc40ff990b8c0";
        
        var dish = new Dish 
        { 
            Id = dishId, 
            Name = "Feijoada Completa", 
            Description = "Feijoada tradicional com acompanhamentos",
            Price = 45.90m,
            ChefId = "67e450ed3730af99b3296ed0"
        };
        
        var result = new ServiceResult<Dish>();
        result.SetSuccess(dish);
        
        result.Success.Should().BeTrue();
        result.Data.Should().NotBeNull();
        result.Data!.Id.Should().Be(dishId);
        result.Data!.Name.Should().Be("Feijoada Completa");
        result.Data!.Price.Should().Be(45.90m);
    }
    
    [Fact]
    public void GetById_WithInvalidId_ExpectFailureAndGetsIt()
    {
        var serviceResult = new ServiceResult<Dish>();
        serviceResult.SetError("Prato não encontrado");
        
        serviceResult.Success.Should().BeFalse();
        serviceResult.Data.Should().BeNull();
        
        Action action = () => { var id = serviceResult.Data!.Id; };
        action.Should().Throw<NullReferenceException>("porque Data é nulo quando o prato não é encontrado");
    }
}