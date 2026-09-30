# ALERT_ERROR_WARNING

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ALERT_ERROR_WARNING extends java.lang.Enum< ALERT_ERROR_WARNING >`

No class-level description documented.

## Constants

- `ALERT_ERROR`
- `ALERT_NONE`
- `ALERT_WARNING`

## Constructors

None documented.

## Methods

### `values`

```java
public static ALERT_ERROR_WARNING [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ALERT_ERROR_WARNING c : ALERT_ERROR_WARNING.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ALERT_ERROR_WARNING valueOf(java.lang.String name)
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
public static ALERT_ERROR_WARNING fromInt(int id)
```

No description documented.

## Source examples

```java
for (ALERT_ERROR_WARNING c : ALERT_ERROR_WARNING.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ALERT_ERROR_WARNING.html`, `ALERT_ERROR_WARNING_1.html`
