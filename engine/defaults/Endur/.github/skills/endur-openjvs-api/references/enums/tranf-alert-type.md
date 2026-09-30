# TRANF_ALERT_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum TRANF_ALERT_TYPE extends java.lang.Enum< TRANF_ALERT_TYPE >`

No class-level description documented.

## Constants

- `TRANF_ALERT_TYPE_OK`
- `TRANF_ALERT_TYPE_OK_CANCEL`
- `TRANF_ALERT_TYPE_PROMPT_WARNING`
- `TRANF_ALERT_TYPE_YES_ALL_NO`
- `TRANF_ALERT_TYPE_YES_NO`
- `TRANF_ALERT_TYPE_YES_NO_CANCEL`

## Constructors

None documented.

## Methods

### `values`

```java
public static TRANF_ALERT_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (TRANF_ALERT_TYPE c : TRANF_ALERT_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static TRANF_ALERT_TYPE valueOf(java.lang.String name)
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
public static TRANF_ALERT_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (TRANF_ALERT_TYPE c : TRANF_ALERT_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `TRANF_ALERT_TYPE.html`, `TRANF_ALERT_TYPE_1.html`
