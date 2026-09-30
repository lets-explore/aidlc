# BPM_STATUS

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum BPM_STATUS extends java.lang.Enum< BPM_STATUS >`

No class-level description documented.

## Constants

- `BPM_STATUS_CANCELLED`
- `BPM_STATUS_FAILED`
- `BPM_STATUS_INITIALIZING`
- `BPM_STATUS_PHANTOM`
- `BPM_STATUS_RUNNING`
- `BPM_STATUS_SERVICE_DOWN`
- `BPM_STATUS_START_FAILED`
- `BPM_STATUS_SUCCEEDED`
- `BPM_STATUS_SUCCEEDED_ERRORS`
- `BPM_STATUS_SUSPENDED`
- `BPM_STATUS_UNKNOWN`

## Constructors

None documented.

## Methods

### `values`

```java
public static BPM_STATUS [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (BPM_STATUS c : BPM_STATUS.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static BPM_STATUS valueOf(java.lang.String name)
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
public static BPM_STATUS fromInt(int id)
```

No description documented.

## Source examples

```java
for (BPM_STATUS c : BPM_STATUS.values()) System.out.println(c);
```

## Provenance

Embedded pages: `BPM_STATUS.html`, `BPM_STATUS_1.html`
