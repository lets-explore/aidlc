# GENERIC_ACTION_EVENT

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum GENERIC_ACTION_EVENT extends java.lang.Enum< GENERIC_ACTION_EVENT >`

No class-level description documented.

## Constants

- `GENERIC_ACTION_EVENT_CMOTION_CREATION_REFRESH_POOL_DATA`
- `GENERIC_ACTION_EVENT_CMOTION_CREATION_REQ_INCR_PIPE_DATA`
- `GENERIC_ACTION_EVENT_CMOTION_CREATION_REQ_INCR_PIPE_POOL_DATA`
- `GENERIC_ACTION_EVENT_CMOTION_CREATION_REQ_PIPE_DATA`
- `GENERIC_ACTION_EVENT_CMOTION_CREATION_REQ_PIPE_POOL_DATA`
- `GENERIC_ACTION_EVENT_CMOTION_CREATION_REQ_SEL_IO_NOMS`
- `GENERIC_ACTION_EVENT_CMOTION_CREATION_RSP_PING`
- `GENERIC_ACTION_EVENT_CMOTION_CREATION_SET_PIPELINE_FILTER`
- `GENERIC_ACTION_EVENT_CMOTION_WORKSHEET_NFY_NOMS_PROCESSED`
- `GENERIC_ACTION_EVENT_CMOTION_WORKSHEET_NFY_QUERY_COMPLETED`
- `GENERIC_ACTION_EVENT_CMOTION_WORKSHEET_REQ_PING`
- `GENERIC_ACTION_EVENT_CMOTION_WORKSHEET_RSP_INCR_PIPE_DATA`
- `GENERIC_ACTION_EVENT_CMOTION_WORKSHEET_RSP_INCR_PIPE_POOL_DATA`
- `GENERIC_ACTION_EVENT_CMOTION_WORKSHEET_RSP_PIPE_DATA`
- `GENERIC_ACTION_EVENT_CMOTION_WORKSHEET_RSP_PIPE_POOL_DATA`
- `GENERIC_ACTION_EVENT_CMOTION_WORKSHEET_RSP_SEL_IO_NOMS`
- `GENERIC_ACTION_EVENT_END`
- `GENERIC_ACTION_EVENT_INVALID`
- `GENERIC_ACTION_EVENT_START`

## Constructors

None documented.

## Methods

### `values`

```java
public static GENERIC_ACTION_EVENT [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (GENERIC_ACTION_EVENT c : GENERIC_ACTION_EVENT.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static GENERIC_ACTION_EVENT valueOf(java.lang.String name)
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
public static GENERIC_ACTION_EVENT fromInt(int id)
```

No description documented.

## Source examples

```java
for (GENERIC_ACTION_EVENT c : GENERIC_ACTION_EVENT.values()) System.out.println(c);
```

## Provenance

Embedded pages: `GENERIC_ACTION_EVENT.html`, `GENERIC_ACTION_EVENT_1.html`
