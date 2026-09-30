# ChartLegendPosition

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ChartLegendPosition extends java.lang.Enum< ChartLegendPosition >`

No class-level description documented.

## Constants

- `ChartLegendPosition_Bottom`
- `ChartLegendPosition_BottomLeft`
- `ChartLegendPosition_BottomRight`
- `ChartLegendPosition_Left`
- `ChartLegendPosition_None`
- `ChartLegendPosition_Right`
- `ChartLegendPosition_Top`
- `ChartLegendPosition_TopLeft`
- `ChartLegendPosition_TopRight`

## Constructors

None documented.

## Methods

### `values`

```java
public static ChartLegendPosition [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ChartLegendPosition c : ChartLegendPosition.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ChartLegendPosition valueOf(java.lang.String name)
```

Returns the enum constant of this type with the specified name. The string must match exactly an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

**Parameters**
- name - the name of the enum constant to be returned.

**Returns:** the enum constant with the specified name

**Throws**
- java.lang.IllegalArgumentException - if this enum type has no constant with the specified name
- java.lang.NullPointerException - if the argument is null

### `toInt`

```java
public final int toInt()
```

No description documented.

### `jvsValue`

```java
@Deprecated public final int jvsValue()
```

Deprecated.

### `fromInt`

```java
public static ChartLegendPosition fromInt(int id)
```

No description documented.

## Source examples

```java
for (ChartLegendPosition c : ChartLegendPosition.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ChartLegendPosition.html`, `ChartLegendPosition_1.html`
