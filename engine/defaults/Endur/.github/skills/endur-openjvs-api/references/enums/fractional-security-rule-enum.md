# FRACTIONAL_SECURITY_RULE_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum FRACTIONAL_SECURITY_RULE_ENUM extends java.lang.Enum< FRACTIONAL_SECURITY_RULE_ENUM >`

No class-level description documented.

## Constants

- `FRACT_SEC_RULE_BUY_PERMITTED`
- `FRACT_SEC_RULE_CASH_IN_LIEU_OF_FRACTIONAL_SHARES`
- `FRACT_SEC_RULE_DROP`
- `FRACT_SEC_RULE_ROUND_DOWN_X_AND_BELOW`
- `FRACT_SEC_RULE_ROUND_UP_X_AND_ABOVE`

## Constructors

None documented.

## Methods

### `values`

```java
public static FRACTIONAL_SECURITY_RULE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (FRACTIONAL_SECURITY_RULE_ENUM c : FRACTIONAL_SECURITY_RULE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static FRACTIONAL_SECURITY_RULE_ENUM valueOf(java.lang.String name)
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
public static FRACTIONAL_SECURITY_RULE_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (FRACTIONAL_SECURITY_RULE_ENUM c : FRACTIONAL_SECURITY_RULE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `FRACTIONAL_SECURITY_RULE_ENUM.html`, `FRACTIONAL_SECURITY_RULE_ENUM_1.html`
