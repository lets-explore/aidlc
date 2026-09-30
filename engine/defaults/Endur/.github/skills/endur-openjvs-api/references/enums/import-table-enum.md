# IMPORT_TABLE_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum IMPORT_TABLE_ENUM extends java.lang.Enum< IMPORT_TABLE_ENUM >`

No class-level description documented.

## Constants

- `IMPORT_CASH_FLOW_TABLE`
- `IMPORT_CUSTOM_TABLE`
- `IMPORT_DEAL_TABLE`
- `IMPORT_STD_TABLE`
- `IMPORT_VOL_TABLE`

## Constructors

None documented.

## Methods

### `values`

```java
public static IMPORT_TABLE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (IMPORT_TABLE_ENUM c : IMPORT_TABLE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static IMPORT_TABLE_ENUM valueOf(java.lang.String name)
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
public static IMPORT_TABLE_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (IMPORT_TABLE_ENUM c : IMPORT_TABLE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `IMPORT_TABLE_ENUM.html`, `IMPORT_TABLE_ENUM_1.html`
