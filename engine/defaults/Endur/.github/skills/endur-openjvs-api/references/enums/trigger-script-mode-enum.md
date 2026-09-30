# TRIGGER_SCRIPT_MODE_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum TRIGGER_SCRIPT_MODE_ENUM extends java.lang.Enum< TRIGGER_SCRIPT_MODE_ENUM >`

No class-level description documented.

## Constants

- `TRIGGER_SCRIPT_MODE_DEFAULT`
- `TRIGGER_SCRIPT_MODE_DELINK_FUTURE_DEALS`
- `TRIGGER_SCRIPT_MODE_EFP_BREAKUP`
- `TRIGGER_SCRIPT_MODE_EFP_POSTING_REVERSAL`
- `TRIGGER_SCRIPT_MODE_EFP_VOLUME_TRUE_UP`
- `TRIGGER_SCRIPT_MODE_LINK_FUTURE_DEALS`

## Constructors

None documented.

## Methods

### `values`

```java
public static TRIGGER_SCRIPT_MODE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (TRIGGER_SCRIPT_MODE_ENUM c : TRIGGER_SCRIPT_MODE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static TRIGGER_SCRIPT_MODE_ENUM valueOf(java.lang.String name)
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
public static TRIGGER_SCRIPT_MODE_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (TRIGGER_SCRIPT_MODE_ENUM c : TRIGGER_SCRIPT_MODE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `TRIGGER_SCRIPT_MODE_ENUM.html`, `TRIGGER_SCRIPT_MODE_ENUM_1.html`
