# ROLL_CONV_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ROLL_CONV_ENUM extends java.lang.Enum< ROLL_CONV_ENUM >`

No class-level description documented.

## Constants

- `RC_AT_MATURITY`
- `RC_CALENDAR_DAY`
- `RC_EOM`
- `RC_FRN`
- `RC_IMM`
- `RC_IMM_CDS`
- `RC_IMM_COMMONWEALTH`
- `RC_NORMAL`
- `RC_NORMAL_CDS`
- `RC_NORMAL_NO_EOM`
- `RC_RESET_DAYS`

## Constructors

None documented.

## Methods

### `values`

```java
public static ROLL_CONV_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ROLL_CONV_ENUM c : ROLL_CONV_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ROLL_CONV_ENUM valueOf(java.lang.String name)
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
public static ROLL_CONV_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (ROLL_CONV_ENUM c : ROLL_CONV_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ROLL_CONV_ENUM.html`, `ROLL_CONV_ENUM_1.html`
