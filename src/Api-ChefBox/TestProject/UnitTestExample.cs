using FluentAssertions;

namespace TestProject;

public class UnitTestExample
{
    [Fact]
    public void Given_true_Then_Should_Be_True()
    {
        true.Should().BeTrue();
    }
}