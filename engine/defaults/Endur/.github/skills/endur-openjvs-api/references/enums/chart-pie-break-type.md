# ChartPieBreakType

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ChartPieBreakType extends java.lang.Enum< ChartPieBreakType >`

No class-level description documented.

## Constants

- `ChartPieBreakType_All`
- `ChartPieBreakType_Alternating`
- `ChartPieBreakType_None`
- `ChartPieBreakType_Others`

## Constructors

None documented.

## Methods

### `values`

```java
public static ChartPieBreakType [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ChartPieBreakType c : ChartPieBreakType.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ChartPieBreakType valueOf(java.lang.String name)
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
public static ChartPieBreakType fromInt(int id)
```

No description documented.

## Source examples

```java
for (ChartPieBreakType c : ChartPieBreakType.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ChartPieBreakType.html`, `ChartPieBreakType_1.html`
