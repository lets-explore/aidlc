# ECOM_SCOPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ECOM_SCOPE extends java.lang.Enum< ECOM_SCOPE >`

No class-level description documented.

## Constants

- `CUSTOM_TRANSPORT_BASE`
- `EXTERNAL_MSG`
- `IN_PROCESS_MSG`
- `IN_SESSION_MSG`
- `INTERNAL_MSG`
- `LOCAL_MSG`
- `NOTIFICATION_MSG`
- `UNKNOWN_MSG`

## Constructors

None documented.

## Methods

### `values`

```java
public static ECOM_SCOPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ECOM_SCOPE c : ECOM_SCOPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ECOM_SCOPE valueOf(java.lang.String name)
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
public static ECOM_SCOPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (ECOM_SCOPE c : ECOM_SCOPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ECOM_SCOPE.html`, `ECOM_SCOPE_1.html`
