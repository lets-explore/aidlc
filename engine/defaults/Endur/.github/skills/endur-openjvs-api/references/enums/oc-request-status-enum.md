# OC_REQUEST_STATUS_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum OC_REQUEST_STATUS_ENUM extends java.lang.Enum< OC_REQUEST_STATUS_ENUM >`

No class-level description documented.

## Constants

- `OC_STATUS_FAILURE_ALREADY_RUN`
- `OC_STATUS_FAILURE_APPLICATION_FAULTED`
- `OC_STATUS_FAILURE_CANNOT_CAPTURE_EXTERNAL_SYSTEM`
- `OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD`
- `OC_STATUS_FAILURE_CANNOT_SUBMIT_PUSH_REQUEST`
- `OC_STATUS_FAILURE_CANNOT_SUBMIT_PUSH_RESPONSE`
- `OC_STATUS_FAILURE_CANNOT_TRANSFORM_XML`
- `OC_STATUS_FAILURE_FAILED_TO_RESPOND`
- `OC_STATUS_FAILURE_INCORRECTLY_FORMED_ARG`
- `OC_STATUS_FAILURE_INVALID_ARG`
- `OC_STATUS_FAILURE_INVALID_IDENTIFIER`
- `OC_STATUS_FAILURE_INVALID_REQUEST`
- `OC_STATUS_FAILURE_INVALID_SECURITY_PRIVILEGE`
- `OC_STATUS_FAILURE_LIMIT_FAULT`
- `OC_STATUS_FAILURE_METHOD_ABORTED`
- `OC_STATUS_FAILURE_METHOD_NOT_PROCESSED`
- `OC_STATUS_FAILURE_MULTIPLE_TEMPLATE_REFS`
- `OC_STATUS_FAILURE_MUST_UNDERSTAND`
- `OC_STATUS_FAILURE_NO_JOB_ID`
- `OC_STATUS_FAILURE_NO_LICENSE`
- `OC_STATUS_FAILURE_REQUEST_TIME_OUT`
- `OC_STATUS_FAILURE_UNAUTHORIZED_USER`
- `OC_STATUS_FAILURE_UNSUPPORTED_PRODUCT_HOSPITALIZED`
- `OC_STATUS_FAILURE_VERSION_MISMATCH`
- `OC_STATUS_SUCCEED`

## Constructors

None documented.

## Methods

### `values`

```java
public static OC_REQUEST_STATUS_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (OC_REQUEST_STATUS_ENUM c : OC_REQUEST_STATUS_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static OC_REQUEST_STATUS_ENUM valueOf(java.lang.String name)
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
public static OC_REQUEST_STATUS_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (OC_REQUEST_STATUS_ENUM c : OC_REQUEST_STATUS_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `OC_REQUEST_STATUS_ENUM.html`, `OC_REQUEST_STATUS_ENUM_1.html`
