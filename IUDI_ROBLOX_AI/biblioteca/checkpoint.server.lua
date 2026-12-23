-- ServerScriptService/Checkpoint.server.lua
-- Crie Parts chamadas Checkpoint1, Checkpoint2 etc. em Workspace/Checkpoints.

local Players = game:GetService("Players")
local folder = workspace:WaitForChild("Checkpoints")
local saved = {}

local function connectCheckpoint(part)
    if not part:IsA("BasePart") then return end
    part.Touched:Connect(function(hit)
        local character = hit:FindFirstAncestorOfClass("Model")
        local player = character and Players:GetPlayerFromCharacter(character)
        if player then
            saved[player] = part
        end
    end)
end

for _, part in ipairs(folder:GetChildren()) do
    connectCheckpoint(part)
end
folder.ChildAdded:Connect(connectCheckpoint)

Players.PlayerAdded:Connect(function(player)
    player.CharacterAdded:Connect(function(character)
        local checkpoint = saved[player]
        if checkpoint then
            local root = character:WaitForChild("HumanoidRootPart")
            root.CFrame = checkpoint.CFrame + Vector3.new(0, 4, 0)
        end
    end)
end)

Players.PlayerRemoving:Connect(function(player)
    saved[player] = nil
end)
