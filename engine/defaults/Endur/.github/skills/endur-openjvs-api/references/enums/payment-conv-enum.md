# PAYMENT_CONV_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum PAYMENT_CONV_ENUM extends java.lang.Enum< PAYMENT_CONV_ENUM >`

No class-level description documented.

## Constants

- `DS_CALENDAR_DAY`
- `DS_FOLLOW`
- `DS_LME`
- `DS_MOD_FOLLOW`
- `DS_MOD_PRECEDING`
- `DS_MOD_WEEKEND`
- `DS_NONE`
- `DS_PRECEDING`
- `DS_WEEKEND_SPLIT`
- `DS_WEEKEND_SPLIT_KOREAN`

## Constructors

None documented.

## Methods

### `values`

```java
public static PAYMENT_CONV_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (PAYMENT_CONV_ENUM c : PAYMENT_CONV_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static PAYMENT_CONV_ENUM valueOf(java.lang.String name)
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
public static PAYMENT_CONV_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (PAYMENT_CONV_ENUM c : PAYMENT_CONV_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `PAYMENT_CONV_ENUM.html`, `PAYMENT_CONV_ENUM_1.html`
