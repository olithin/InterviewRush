# Build from repo root so content/problems is available for import-content.
# Render: Root Directory empty, Dockerfile path = backend/src/QAQuest.Api/Dockerfile
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY backend/src/QAQuest.Api/QAQuest.Api.csproj backend/src/QAQuest.Api/
RUN dotnet restore backend/src/QAQuest.Api/QAQuest.Api.csproj
COPY backend/src/QAQuest.Api/ backend/src/QAQuest.Api/
COPY content/ content/
RUN dotnet publish backend/src/QAQuest.Api/QAQuest.Api.csproj -c Release -o /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final
WORKDIR /app
COPY --from=build /app/publish .
COPY --from=build /src/content /app/content
EXPOSE 8080
# Render sets $PORT at runtime; build-time ENV cannot expand it.
ENTRYPOINT ["sh", "-c", "dotnet QAQuest.Api.dll --urls http://0.0.0.0:${PORT:-8080}"]
