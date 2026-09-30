# IDX_IMODE_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum IDX_IMODE_ENUM extends java.lang.Enum< IDX_IMODE_ENUM >`

No class-level description documented.

## Constants

- `IDX_IMODE_CBM`
- `IDX_IMODE_CLUSTER`
- `IDX_IMODE_INDIVIDUAL`
- `IDX_IMODE_LISTING`

## Constructors

None documented.

## Methods

### `values`

```java
public static IDX_IMODE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (IDX_IMODE_ENUM c : IDX_IMODE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static IDX_IMODE_ENUM valueOf(java.lang.String name)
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
public static IDX_IMODE_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (IDX_IMODE_ENUM c : IDX_IMODE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `IDX_IMODE_ENUM.html`, `IDX_IMODE_ENUM_1.html`
