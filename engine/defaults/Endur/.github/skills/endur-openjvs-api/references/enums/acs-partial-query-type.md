# ACS_PARTIAL_QUERY_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ACS_PARTIAL_QUERY_TYPE extends java.lang.Enum< ACS_PARTIAL_QUERY_TYPE >`

No class-level description documented.

## Constants

- `ACS_PARTIAL_QUERY_TYPE_BO_DOCUMENT`
- `ACS_PARTIAL_QUERY_TYPE_EXTERNAL_ENTRY`
- `ACS_PARTIAL_QUERY_TYPE_MANUAL_ENTRY`
- `ACS_PARTIAL_QUERY_TYPE_NONE`
- `ACS_PARTIAL_QUERY_TYPE_TRANSACTION`
- `ACS_PARTIAL_QUERY_TYPE_TRANSACTION_EVENT`

## Constructors

None documented.

## Methods

### `values`

```java
public static ACS_PARTIAL_QUERY_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ACS_PARTIAL_QUERY_TYPE c : ACS_PARTIAL_QUERY_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ACS_PARTIAL_QUERY_TYPE valueOf(java.lang.String name)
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
public final int jvsValue()
```

No description documented.

### `fromInt`

```java
public static ACS_PARTIAL_QUERY_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (ACS_PARTIAL_QUERY_TYPE c : ACS_PARTIAL_QUERY_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ACS_PARTIAL_QUERY_TYPE.html`, `ACS_PARTIAL_QUERY_TYPE_1.html`
