# ChartAxisType

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ChartAxisType extends java.lang.Enum< ChartAxisType >`

No class-level description documented.

## Constants

- `ChartAxisType_None`
- `ChartAxisType_X`
- `ChartAxisType_X2`
- `ChartAxisType_Y`
- `ChartAxisType_Y2`
- `ChartAxisType_Z`
- `ChartAxisType_Z2`

## Constructors

None documented.

## Methods

### `values`

```java
public static ChartAxisType [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ChartAxisType c : ChartAxisType.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ChartAxisType valueOf(java.lang.String name)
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
public static ChartAxisType fromInt(int id)
```

No description documented.

## Source examples

```java
for (ChartAxisType c : ChartAxisType.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ChartAxisType.html`, `ChartAxisType_1.html`
