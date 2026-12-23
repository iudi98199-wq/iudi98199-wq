-- StarterPlayer/StarterPlayerScripts/Sprint.client.lua
-- Exemplo visual/local. Para jogos competitivos, valide velocidade no servidor.

local UserInputService = game:GetService("UserInputService")
local Players = game:GetService("Players")

local player = Players.LocalPlayer
local WALK_SPEED = 16
local SPRINT_SPEED = 22

local function setSprinting(enabled)
    local character = player.Character
    local humanoid = character and character:FindFirstChildOfClass("Humanoid")
    if humanoid then
        humanoid.WalkSpeed = enabled and SPRINT_SPEED or WALK_SPEED
    end
end

UserInputService.InputBegan:Connect(function(input, processed)
    if processed then return end
    if input.KeyCode == Enum.KeyCode.LeftShift then
        setSprinting(true)
    end
end)

UserInputService.InputEnded:Connect(function(input)
    if input.KeyCode == Enum.KeyCode.LeftShift then
        setSprinting(false)
    end
end)

player.CharacterAdded:Connect(function()
    setSprinting(false)
end)
