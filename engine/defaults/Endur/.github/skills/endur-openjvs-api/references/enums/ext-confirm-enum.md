# EXT_CONFIRM_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum EXT_CONFIRM_ENUM extends java.lang.Enum< EXT_CONFIRM_ENUM >`

No class-level description documented.

## Constants

- `EXT_CONFIRM_INST_RECEIVED`
- `EXT_CONFIRM_INST_RETURNED_SIGNED`
- `EXT_CONFIRM_INST_RETURNED_UNSIGNED`
- `EXT_CONFIRM_KNOWN`
- `EXT_CONFIRM_RECEIVED`
- `EXT_CONFIRM_RETURNED_SIGNED`
- `EXT_CONFIRM_RETURNED_UNSIGNED`
- `EXT_CONFIRM_UNKNOWN`
- `NUM_EXT_CONFIRMS`

## Constructors

None documented.

## Methods

### `values`

```java
public static EXT_CONFIRM_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (EXT_CONFIRM_ENUM c : EXT_CONFIRM_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static EXT_CONFIRM_ENUM valueOf(java.lang.String name)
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
public static EXT_CONFIRM_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (EXT_CONFIRM_ENUM c : EXT_CONFIRM_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `EXT_CONFIRM_ENUM.html`, `EXT_CONFIRM_ENUM_1.html`
