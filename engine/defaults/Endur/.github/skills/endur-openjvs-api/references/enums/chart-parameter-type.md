# ChartParameterType

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ChartParameterType extends java.lang.Enum< ChartParameterType >`

No class-level description documented.

## Constants

- `ChartParameterType_DateTime`
- `ChartParameterType_Float`
- `ChartParameterType_Hpa`
- `ChartParameterType_Integer`
- `ChartParameterType_Invalid`
- `ChartParameterType_String`

## Constructors

None documented.

## Methods

### `values`

```java
public static ChartParameterType [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ChartParameterType c : ChartParameterType.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ChartParameterType valueOf(java.lang.String name)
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
public static ChartParameterType fromInt(int id)
```

No description documented.

## Source examples

```java
for (ChartParameterType c : ChartParameterType.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ChartParameterType.html`, `ChartParameterType_1.html`
