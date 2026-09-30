# INS_CLASS_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum INS_CLASS_ENUM extends java.lang.Enum< INS_CLASS_ENUM >`

No class-level description documented.

## Constants

- `INS_PERPETUAL`
- `INS_SHARED`
- `INS_UNIQUE`
- `NUM_INS_CLASS_ENUM`

## Constructors

None documented.

## Methods

### `values`

```java
public static INS_CLASS_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (INS_CLASS_ENUM c : INS_CLASS_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static INS_CLASS_ENUM valueOf(java.lang.String name)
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
public static INS_CLASS_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (INS_CLASS_ENUM c : INS_CLASS_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `INS_CLASS_ENUM.html`, `INS_CLASS_ENUM_1.html`
