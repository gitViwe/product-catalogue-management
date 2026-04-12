using System.Text.Json;
using System.Text.Json.Serialization;
using ProductCatalog.Application.DTO;

namespace ProductCatalog.Serialization;

public class CategoryTreeConverter : JsonConverter<List<CategoryNode>>
{
    public override List<CategoryNode>? Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options) 
        => throw new NotImplementedException("Read is not required for this exercise.");

    public override void Write(Utf8JsonWriter writer, List<CategoryNode> value, JsonSerializerOptions options)
    {
        writer.WriteStartArray();
        foreach (var node in value)
        {
            writer.WriteStartObject();
            writer.WriteNumber("key", node.Id);
            writer.WriteString("label", node.Name);
            
            if (node.Children.Any())
            {
                writer.WritePropertyName("items");
                Write(writer, node.Children, options); // Recursive call
            }
            
            writer.WriteEndObject();
        }
        writer.WriteEndArray();
    }
}