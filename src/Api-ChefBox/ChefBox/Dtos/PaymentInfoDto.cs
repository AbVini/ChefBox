using ChefBox.Models;
using ChefBox.Models.Enums;
using System.ComponentModel.DataAnnotations;

namespace ChefBox.Dtos;

public class PaymentInfoDto
{
    public PaymentInfoDto(PaymentInfo paymentInfo)
    {
        PaymentType = paymentInfo.PaymentType.ToString();
        PaymentKey = paymentInfo.PaymentKey;
    }
    public string PaymentType { get; set; } = string.Empty;
    public string PaymentKey { get; set; } = string.Empty;
}

public class PaymentInfoItemDto
{
    
    [Required(ErrorMessage = "O tipo de pagamento é obrigatório")]
    [EnumDataType(typeof(PaymentType), ErrorMessage = "Tipo de pagamento inválido")]
    public PaymentType PaymentType { get; set; }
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