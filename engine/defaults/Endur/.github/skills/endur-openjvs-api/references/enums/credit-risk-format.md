# CREDIT_RISK_FORMAT

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum CREDIT_RISK_FORMAT extends java.lang.Enum< CREDIT_RISK_FORMAT >`

No class-level description documented.

## Constants

- `NUM_CREDIT_RISK_FORMATS`
- `RISKY_DISCOUNT_FACTOR`
- `SURVIVAL_PROBABILITY`

## Constructors

None documented.

## Methods

### `values`

```java
public static CREDIT_RISK_FORMAT [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (CREDIT_RISK_FORMAT c : CREDIT_RISK_FORMAT.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static CREDIT_RISK_FORMAT valueOf(java.lang.String name)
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
public static CREDIT_RISK_FORMAT fromInt(int id)
```

No description documented.

## Source examples

```java
for (CREDIT_RISK_FORMAT c : CREDIT_RISK_FORMAT.values()) System.out.println(c);
```

## Provenance

Embedded pages: `CREDIT_RISK_FORMAT.html`, `CREDIT_RISK_FORMAT_1.html`
