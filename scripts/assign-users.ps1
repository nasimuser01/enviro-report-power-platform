# Gives the EnviroReport test users their security roles in one environment.
# Security roles travel in the solution; user role assignments do not.
# Run once per environment (Dev, Test, Prod) after the EnviroReport solution is imported.
#
# Usage:
#   .\scripts\assign-users.ps1 -Environment 2009e2e7-0f8a-e81f-862f-e4dc62d1d1c9
#
# Reference: https://learn.microsoft.com/power-platform/developer/cli/reference/admin  (pac admin assign-user)

param(
    [Parameter(Mandatory = $true)]
    [string]$Environment   # environment ID or URL
)

$tenant = "Adelies341.onmicrosoft.com"

# user (UPN prefix) -> EnviroReport role
$assignments = @(
    @{ User = "triage.officer"; Role = "EnviroReport - Triage Officer" },
    @{ User = "jordan.field";   Role = "EnviroReport - Field Officer" },
    @{ User = "sam.field";      Role = "EnviroReport - Field Officer" },
    @{ User = "manager";        Role = "EnviroReport - Manager" }
)

foreach ($a in $assignments) {
    $upn = "$($a.User)@$tenant"

    Write-Host "Assigning Basic User to $upn ..."
    pac admin assign-user --environment $Environment --user $upn --role "Basic User"

    Write-Host "Assigning $($a.Role) to $upn ..."
    pac admin assign-user --environment $Environment --user $upn --role $a.Role
}

Write-Host ""
Write-Host "Done. Still manual in each environment:"
Write-Host " - Triage team (Owner team) with role 'EnviroReport - Triage Officer' and member triage.officer"
Write-Host " - Share the command component library with the users"
