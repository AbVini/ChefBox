using ChefBox.Services;
using ChefBox.Utils;
using Microsoft.AspNetCore.Mvc;

namespace ChefBox.Controllers.Shared;

public class CustomController : ControllerBase
{
    protected bool IsAdmin()
    {
        return UserClaims.Role(User) == "ADMIN";
    }

    protected bool IsChef()
    {
        return UserClaims.Role(User) == "CHEF";
    }

    protected bool IsCustomer()
    {
        return UserClaims.Role(User) == "CUSTOMER";
    }

    protected bool HasAuthorization(string id)
    {
        return UserClaims.Id(User) == id || IsAdmin();
    }

    protected bool DontHasAuthorization(string id)
    {
        return !HasAuthorization(id);
    }

    protected ActionResult HandleUnauthorized()
    {
        return Unauthorized(new ServiceResult<bool>(false).GetErroResult("unauthorized"));
    }
}