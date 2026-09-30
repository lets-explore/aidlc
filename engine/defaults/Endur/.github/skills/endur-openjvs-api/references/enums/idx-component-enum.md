# IDX_COMPONENT_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum IDX_COMPONENT_ENUM extends java.lang.Enum< IDX_COMPONENT_ENUM >`

No class-level description documented.

## Constants

- `IDX_COMPONENT_BASIS`
- `IDX_COMPONENT_FIXED_PX`
- `IDX_COMPONENT_LOC_DIFF`
- `IDX_COMPONENT_MARGIN`
- `IDX_COMPONENT_OTHER`
- `IDX_COMPONENT_PHYS_PREM`
- `IDX_COMPONENT_TRANSPORT`

## Constructors

None documented.

## Methods

### `values`

```java
public static IDX_COMPONENT_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (IDX_COMPONENT_ENUM c : IDX_COMPONENT_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static IDX_COMPONENT_ENUM valueOf(java.lang.String name)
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
public static IDX_COMPONENT_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (IDX_COMPONENT_ENUM c : IDX_COMPONENT_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `IDX_COMPONENT_ENUM.html`, `IDX_COMPONENT_ENUM_1.html`
