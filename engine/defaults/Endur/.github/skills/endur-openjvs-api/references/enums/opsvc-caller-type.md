# OPSVC_CALLER_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum OPSVC_CALLER_TYPE extends java.lang.Enum< OPSVC_CALLER_TYPE >`

No class-level description documented.

## Constants

- `OPSVC_CALLER_MANAGE_QUANTITIES`
- `OPSVC_CALLER_STL_INSTR_PROPAGATE`
- `OPSVC_CALLER_STL_INSTR_SCRIPT`
- `OPSVC_CALLER_STL_INSTR_SETTLE_DESK`
- `OPSVC_CALLER_STL_INSTR_SETTLEMENTS`
- `OPSVC_CALLER_STL_INSTR_TRADING_MGR`
- `OPSVC_CALLER_UNSPECIFIED`

## Constructors

None documented.

## Methods

### `values`

```java
public static OPSVC_CALLER_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (OPSVC_CALLER_TYPE c : OPSVC_CALLER_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static OPSVC_CALLER_TYPE valueOf(java.lang.String name)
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
public static OPSVC_CALLER_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (OPSVC_CALLER_TYPE c : OPSVC_CALLER_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `OPSVC_CALLER_TYPE.html`, `OPSVC_CALLER_TYPE_1.html`
