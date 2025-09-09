using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.Hosting;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular", p => p.WithOrigins("http://localhost:4200").AllowAnyHeader().AllowAnyMethod());
});
var app = builder.Build();
app.UseSwagger();
app.UseSwaggerUI();

app.UseCors("AllowAngular");
app.MapGet("/", () => Results.Ok(new { ok = true, project = "TareaSemana5 API" }));

// Producto model
record Producto(int Id, string Nombre, string Descripcion, decimal Precio, int Stock);

// In-memory store
var productos = new List<Producto>
{
    new Producto(1, "Lapicero", "Lapicero azul", 0.5m, 100),
    new Producto(2, "Cuaderno", "Cuaderno A4 100 hojas", 2.5m, 50)
};
var nextId = productos.Max(p => p.Id) + 1;

// CRUD endpoints
app.MapGet("/api/productos", () => Results.Ok(productos));

app.MapGet("/api/productos/{id:int}", (int id) =>
{
    var p = productos.FirstOrDefault(x => x.Id == id);
    return p is not null ? Results.Ok(p) : Results.NotFound();
});

app.MapPost("/api/productos", (ProductoInput input) =>
{
    if (string.IsNullOrWhiteSpace(input.Nombre)) return Results.BadRequest(new { message = "Nombre requerido" });
    var prod = new Producto(nextId++, input.Nombre, input.Descripcion ?? "", input.Precio, input.Stock);
    productos.Add(prod);
    return Results.Created($"/api/productos/{prod.Id}", prod);
});

app.MapPut("/api/productos/{id:int}", (int id, ProductoInput input) =>
{
    var idx = productos.FindIndex(x => x.Id == id);
    if (idx == -1) return Results.NotFound();
    var updated = new Producto(id, input.Nombre, input.Descripcion ?? "", input.Precio, input.Stock);
    productos[idx] = updated;
    return Results.Ok(updated);
});

app.MapDelete("/api/productos/{id:int}", (int id) =>
{
    var prod = productos.FirstOrDefault(x => x.Id == id);
    if (prod is null) return Results.NotFound();
    productos.Remove(prod);
    return Results.Ok(new { message = "Eliminado" });
});

app.Run();

// DTO used for create/update
public record ProductoInput(string Nombre, string? Descripcion, decimal Precio, int Stock);
