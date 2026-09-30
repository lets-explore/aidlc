# PARAM_MOD_TYPES

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum PARAM_MOD_TYPES extends java.lang.Enum< PARAM_MOD_TYPES >`

No class-level description documented.

## Constants

- `PROFILE_MOD_ACCT_DATE`
- `PROFILE_MOD_DELETE_ROW`
- `PROFILE_MOD_END_DATE`
- `PROFILE_MOD_MERGE_ROWS`
- `PROFILE_MOD_PYMT_DATE`
- `PROFILE_MOD_SPLIT_ROW`
- `PROFILE_MOD_START_DATE`

## Constructors

None documented.

## Methods

### `values`

```java
public static PARAM_MOD_TYPES [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (PARAM_MOD_TYPES c : PARAM_MOD_TYPES.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static PARAM_MOD_TYPES valueOf(java.lang.String name)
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
public static PARAM_MOD_TYPES fromInt(int id)
```

No description documented.

## Source examples

```java
for (PARAM_MOD_TYPES c : PARAM_MOD_TYPES.values()) System.out.println(c);
```

## Provenance

Embedded pages: `PARAM_MOD_TYPES.html`, `PARAM_MOD_TYPES_1.html`
