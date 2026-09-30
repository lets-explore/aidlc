# DEAL_LOCK_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum DEAL_LOCK_TYPE extends java.lang.Enum< DEAL_LOCK_TYPE >`

No class-level description documented.

## Constants

- `DEAL_LOCKED_PERMANENT`
- `DEAL_LOCKED_SINGLE_SESSION`
- `DEAL_LOCKED_SINGLE_UPDATE`
- `DEAL_UNLOCKED`
- `NUM_DEAL_LOCK_TYPE`

## Constructors

None documented.

## Methods

### `values`

```java
public static DEAL_LOCK_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (DEAL_LOCK_TYPE c : DEAL_LOCK_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static DEAL_LOCK_TYPE valueOf(java.lang.String name)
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
public static DEAL_LOCK_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (DEAL_LOCK_TYPE c : DEAL_LOCK_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `DEAL_LOCK_TYPE.html`, `DEAL_LOCK_TYPE_1.html`
