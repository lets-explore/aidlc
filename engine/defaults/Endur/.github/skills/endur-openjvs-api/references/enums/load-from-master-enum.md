# LOAD_FROM_MASTER_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum LOAD_FROM_MASTER_ENUM extends java.lang.Enum< LOAD_FROM_MASTER_ENUM >`

No class-level description documented.

## Constants

- `DEBUG_TABLE`
- `ENVIRONMENT_VARIABLES_TABLE`
- `LOAD_PROCESS_TABLE`
- `LOADED_TRADE_SOURCES_HPA`
- `MARKET_MANAGEMENT_TABLE`
- `MASTER_PING_INFO_TABLE`
- `MISSING_LOAD_FROM_MASTER_ENUM`
- `REMOTE_STATUS_OBJECT_TABLE`

## Constructors

None documented.

## Methods

### `values`

```java
public static LOAD_FROM_MASTER_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (LOAD_FROM_MASTER_ENUM c : LOAD_FROM_MASTER_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static LOAD_FROM_MASTER_ENUM valueOf(java.lang.String name)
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
public static LOAD_FROM_MASTER_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (LOAD_FROM_MASTER_ENUM c : LOAD_FROM_MASTER_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `LOAD_FROM_MASTER_ENUM.html`, `LOAD_FROM_MASTER_ENUM_1.html`
