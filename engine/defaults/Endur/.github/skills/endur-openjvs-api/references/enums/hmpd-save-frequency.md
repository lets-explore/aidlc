# HMPD_SAVE_FREQUENCY

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum HMPD_SAVE_FREQUENCY extends java.lang.Enum< HMPD_SAVE_FREQUENCY >`

No class-level description documented.

## Constants

- `HMPD_SAVE_CONTRACT_EXP`
- `HMPD_SAVE_DAILY`
- `HMPD_SAVE_DATE_SEQUENCE`
- `HMPD_SAVE_HISTORICAL`
- `HMPD_SAVE_HOL_LIST`
- `HMPD_SAVE_RESET_DATE`

## Constructors

None documented.

## Methods

### `values`

```java
public static HMPD_SAVE_FREQUENCY [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (HMPD_SAVE_FREQUENCY c : HMPD_SAVE_FREQUENCY.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static HMPD_SAVE_FREQUENCY valueOf(java.lang.String name)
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
public static HMPD_SAVE_FREQUENCY fromInt(int id)
```

No description documented.

## Source examples

```java
for (HMPD_SAVE_FREQUENCY c : HMPD_SAVE_FREQUENCY.values()) System.out.println(c);
```

## Provenance

Embedded pages: `HMPD_SAVE_FREQUENCY.html`, `HMPD_SAVE_FREQUENCY_1.html`
