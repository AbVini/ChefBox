using ChefBox.Models;
using ChefBox.Models.Enums;
using System.ComponentModel.DataAnnotations;

namespace ChefBox.Dtos;

public class PaymentInfoDto
{
    public PaymentInfoDto(PaymentInfo paymentInfo)
    {
        Id = paymentInfo.Id;
        PaymentType = paymentInfo.PaymentType.ToString();
        PaymentKey = paymentInfo.PaymentKey;
    }
    
    public string Id { get; set; } = string.Empty;
    public string PaymentType { get; set; } = string.Empty;
    public string PaymentKey { get; set; } = string.Empty;
}

public class PaymentInfoItemDto
{
    public string? Id { get; set; }
    
    [Required(ErrorMessage = "O tipo de pagamento é obrigatório")]
    [EnumDataType(typeof(PaymentType), ErrorMessage = "Tipo de pagamento inválido")]
    public PaymentType PaymentType { get; set; }
    
    [Required(ErrorMessage = "A chave de pagamento é obrigatória")]
    [StringLength(100, MinimumLength = 5, ErrorMessage = "A chave de pagamento deve ter entre 5 e 100 caracteres")]
    public string PaymentKey { get; set; } = string.Empty;
}

public class UpdatePaymentInfosDto
{
    [Required(ErrorMessage = "A lista de informações de pagamento é obrigatória")]
    public List<PaymentInfoItemDto> PaymentInfos { get; set; } = new List<PaymentInfoItemDto>();
}

public class UserPaymentInfoListDto
{
    public UserPaymentInfoListDto(User user)
    {
        UserId = user.Id;
        UserName = user.Name;
        PaymentInfos = user.PaymentInfo.Select(p => new PaymentInfoDto(p)).ToList();
    }
    
    public string UserId { get; set; } = string.Empty;
    public string UserName { get; set; } = string.Empty;
    public List<PaymentInfoDto> PaymentInfos { get; set; } = new List<PaymentInfoDto>();
}