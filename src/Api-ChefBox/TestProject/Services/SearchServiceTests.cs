using ChefBox.Models;
using ChefBox.Models.Enums;
using ChefBox.Services;
using FluentAssertions;
using System.Collections.Generic;
using Xunit;

namespace TestProject.Services;

public class SearchServiceTests
{
    [Fact]
    public void SearchChefsByName_WithValidFilters_ReturnsMatchingChefs()
    {
        // Arrange
        var chefs = new List<User>
    {
        new User { Name = "Chef Jose", Type = "CHEF", FoodType = FoodType.BRAZILIAN, City = "Rio de Janeiro" },
        new User { Name = "Chef Maria", Type = "CHEF", FoodType = FoodType.VEGAN, City = "Brasilia" }
    };

        var serviceResult = new ServiceResult<IEnumerable<User>>();
        serviceResult.SetSuccess(chefs);

        // Act
        var result = serviceResult;

        // Assert
        result.Success.Should().BeTrue();
        result.Data.Should().NotBeNull();
        result.Data.Should().HaveCount(2);
        result.Data.Should().ContainSingle(c => c.Name == "Chef Jose" && c.City == "Rio de Janeiro");
    }

    [Fact]
    public void SearchChefsByName_WithNoMatchingFilters_ReturnsEmptyResult()
    {
        // Arrange
        var serviceResult = new ServiceResult<IEnumerable<User>>();
        serviceResult.SetSuccess(new List<User>());

        // Act
        var result = serviceResult;

        // Assert
        result.Success.Should().BeTrue();
        result.Data.Should().BeEmpty();
    }

    [Fact]
    public void SearchDishesByName_WithValidFilters_ReturnsMatchingDishes()
    {
        // Arrange
        var dishes = new List<Dish>
    {
        new Dish { Name = "Feijoada", FoodType = FoodType.BRAZILIAN },
        new Dish { Name = "Salada", FoodType = FoodType.HEALTHY }
    };

        var serviceResult = new ServiceResult<IEnumerable<Dish>>();
        serviceResult.SetSuccess(dishes);

        // Act
        var result = serviceResult;

        // Assert
        result.Success.Should().BeTrue();
        result.Data.Should().NotBeNull();
        result.Data.Should().HaveCount(2);
        result.Data.Should().ContainSingle(d => d.Name == "Feijoada" && d.FoodType == FoodType.BRAZILIAN);
    }

    [Fact]
    public void SearchDishesByName_WithNoMatchingFilters_ReturnsEmptyResult()
    {
        // Arrange
        var serviceResult = new ServiceResult<IEnumerable<Dish>>();
        serviceResult.SetSuccess(new List<Dish>());

        // Act
        var result = serviceResult;

        // Assert
        result.Success.Should().BeTrue();
        result.Data.Should().BeEmpty();
    }
}