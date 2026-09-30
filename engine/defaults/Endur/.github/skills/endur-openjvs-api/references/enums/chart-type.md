# ChartType

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ChartType extends java.lang.Enum< ChartType >`

No class-level description documented.

## Constants

- `ChartType_Area`
- `ChartType_Bar`
- `ChartType_Candle`
- `ChartType_Column`
- `ChartType_Invalid`
- `ChartType_Line`
- `ChartType_Pie`
- `ChartType_Scatter`
- `ChartType_StackArea`
- `ChartType_StackBar`
- `ChartType_StackColumn`

## Constructors

None documented.

## Methods

### `values`

```java
public static ChartType [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ChartType c : ChartType.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ChartType valueOf(java.lang.String name)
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
public static ChartType fromInt(int id)
```

No description documented.

## Source examples

```java
for (ChartType c : ChartType.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ChartType.html`, `ChartType_1.html`
