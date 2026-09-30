# IDX_CONSTRUCTION_METHOD_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum IDX_CONSTRUCTION_METHOD_ENUM extends java.lang.Enum< IDX_CONSTRUCTION_METHOD_ENUM >`

No class-level description documented.

## Constants

- `IDX_CON_STANDARD`
- `IDX_CON_SWAP_OVERNIGHT_INHERITANCE`
- `IDX_CONSTRUCTION_METHOD_STANDARD`
- `NUM_IDX_CON`

## Constructors

None documented.

## Methods

### `values`

```java
public static IDX_CONSTRUCTION_METHOD_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (IDX_CONSTRUCTION_METHOD_ENUM c : IDX_CONSTRUCTION_METHOD_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static IDX_CONSTRUCTION_METHOD_ENUM valueOf(java.lang.String name)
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
public static IDX_CONSTRUCTION_METHOD_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (IDX_CONSTRUCTION_METHOD_ENUM c : IDX_CONSTRUCTION_METHOD_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `IDX_CONSTRUCTION_METHOD_ENUM.html`, `IDX_CONSTRUCTION_METHOD_ENUM_1.html`
