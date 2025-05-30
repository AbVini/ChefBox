namespace ChefBox.Utils;

public static class InitialsGenerator
{
    public static string Generate(string name)
    {
        if (string.IsNullOrWhiteSpace(name))
            return "";

        var words = name.Trim().Split(' ', StringSplitOptions.RemoveEmptyEntries);

        if (words.Length == 1)
        {
            // Se só tem um nome, pega as duas primeiras letras
            return words[0].Length >= 2
                ? words[0].Substring(0, 2).ToUpper()
                : words[0].ToUpper();
        }
        else
        {
            // Se tem mais de um nome, pega primeira letra do primeiro e último nome
            return $"{words[0][0]}{words[^1][0]}".ToUpper();
        }
    }
}