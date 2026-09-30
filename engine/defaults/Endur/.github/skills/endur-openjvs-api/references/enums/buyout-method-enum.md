# BUYOUT_METHOD_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum BUYOUT_METHOD_ENUM extends java.lang.Enum< BUYOUT_METHOD_ENUM >`

No class-level description documented.

## Constants

- `BUYOUT_METHOD_ACCRUED_BUYOUT_DATE`
- `BUYOUT_METHOD_DO_NOT_USE`
- `BUYOUT_METHOD_GENERIC_PROFILE_MOD`
- `BUYOUT_METHOD_LINE_OF_CREDIT`
- `BUYOUT_METHOD_NEW_PROFILE`
- `BUYOUT_METHOD_NEXT_PROFILE`
- `BUYOUT_METHOD_NONE`
- `BUYOUT_METHOD_NUM_METHODS`
- `BUYOUT_METHOD_SAME_PROFILE`
- `BUYOUT_METHOD_SIMPLE`
- `BUYOUT_METHOD_SPLIT`

## Constructors

None documented.

## Methods

### `values`

```java
public static BUYOUT_METHOD_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (BUYOUT_METHOD_ENUM c : BUYOUT_METHOD_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static BUYOUT_METHOD_ENUM valueOf(java.lang.String name)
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
public static BUYOUT_METHOD_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (BUYOUT_METHOD_ENUM c : BUYOUT_METHOD_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `BUYOUT_METHOD_ENUM.html`, `BUYOUT_METHOD_ENUM_1.html`
