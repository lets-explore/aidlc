# PARTY_STATUS_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum PARTY_STATUS_TYPE extends java.lang.Enum< PARTY_STATUS_TYPE >`

No class-level description documented.

## Constants

- `PARTY_AMENDMENT_PENDING_STATUS`
- `PARTY_AUTHORIZED_STATUS`
- `PARTY_CANCEL_AMENDMENT_STATUS`
- `PARTY_PENDING_STATUS`
- `PARTY_SUSPENDED_STATUS`

## Constructors

None documented.

## Methods

### `values`

```java
public static PARTY_STATUS_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (PARTY_STATUS_TYPE c : PARTY_STATUS_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static PARTY_STATUS_TYPE valueOf(java.lang.String name)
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
public static PARTY_STATUS_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (PARTY_STATUS_TYPE c : PARTY_STATUS_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `PARTY_STATUS_TYPE.html`, `PARTY_STATUS_TYPE_1.html`
