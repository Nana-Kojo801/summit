import { createFileRoute, Link } from '@tanstack/react-router'
import { SignIn } from '@clerk/clerk-react'

export const Route = createFileRoute('/auth/sign-in')({
  component: SignInPage,
})

function SignInPage() {
  return (
    <div className="w-full space-y-6">
      <SignIn
        appearance={{
          elements: {
            rootBox: {
              width: '100%',
              maxWidth: '28rem',
            },
            card: {
              background: 'transparent',
              boxShadow: 'none',
              paddingLeft: '10px',
              paddingRight: '10px',
              border: 'none',
            },
            cardBox: {
              boxShadow: 'none',
              border: 'none',
            },
            headerTitle: {
              fontSize: '1.5rem',
              fontWeight: '700',
              color: 'var(--foreground)',
              textAlign: 'center',
              marginBottom: '0.25rem',
            },
            headerSubtitle: {
              fontSize: '0.875rem',
              color: 'var(--muted-foreground)',
              textAlign: 'center',
              marginBottom: '1.5rem',
            },
            socialButtonsBlockButton: {
              background: 'var(--background)',
              border: '2px solid var(--border)',
              borderRadius: '0.5rem',
              padding: '0.625rem 1.5rem',
              fontSize: '0.875rem',
              fontWeight: '500',
              color: 'var(--foreground)',
              transition: 'all 0.2s',
              width: '100%',
              '&:hover': {
                background: 'var(--muted)',
                borderColor: 'oklch(0.48 0.18 285 / 0.2)',
              },
            },
            socialButtonsIconButton: {
              border: '2px solid var(--border)',
              borderRadius: '0.5rem',
            },
            socialButtonsBlockButtonText: {
              fontSize: '0.875rem',
              fontWeight: '500',
              color: 'var(--foreground)',
            },
            dividerLine: {
              background: 'var(--border)',
              height: '1px',
            },
            dividerText: {
              fontSize: '0.75rem',
              color: 'var(--muted-foreground)',
              textTransform: 'uppercase',
              background: 'var(--background)',
              padding: '0 0.5rem',
            },
            formButtonPrimary: {
              background: 'var(--primary)',
              color: 'var(--primary-foreground)',
              borderRadius: '0.5rem',
              padding: '0.625rem 1.5rem',
              fontSize: '0.875rem',
              fontWeight: '600',
              boxShadow: '0 10px 15px -3px oklch(0.48 0.18 285 / 0.25)',
              transition: 'all 0.2s',
              border: 'none',
              width: '100%',
              '&:hover': {
                background: 'oklch(0.48 0.18 285 / 0.9)',
                boxShadow: '0 20px 25px -5px oklch(0.48 0.18 285 / 0.3)',
              },
              '&:focus': {
                boxShadow: '0 0 0 2px oklch(0.48 0.18 285 / 0.2)',
              },
            },
            formFieldLabel: {
              fontSize: '0.875rem',
              fontWeight: '500',
              color: 'var(--foreground)',
              marginBottom: '0.375rem',
            },
            formFieldInput: {
              background: 'var(--background)',
              border: '1px solid var(--border)',
              borderRadius: '0.5rem',
              padding: '0.625rem 1rem',
              fontSize: '0.875rem',
              color: 'var(--foreground)',
              transition: 'all 0.2s',
              width: '100%',
              '&:focus': {
                borderColor: 'var(--primary)',
                outline: 'none',
                boxShadow: '0 0 0 3px oklch(0.48 0.18 285 / 0.2)',
              },
              '&::placeholder': {
                color: 'var(--muted-foreground)',
              },
            },
            formFieldInputShowPasswordButton: {
              color: 'var(--muted-foreground)',
              '&:hover': {
                color: 'var(--foreground)',
              },
            },
            identityPreviewText: {
              fontSize: '0.875rem',
              color: 'var(--foreground)',
            },
            identityPreviewEditButton: {
              fontSize: '0.75rem',
              color: 'var(--primary)',
              '&:hover': {
                color: 'oklch(0.48 0.18 285 / 0.8)',
              },
            },
            formResendCodeLink: {
              fontSize: '0.875rem',
              color: 'var(--primary)',
              fontWeight: '600',
              '&:hover': {
                color: 'oklch(0.48 0.18 285 / 0.8)',
              },
            },
            footer: {
              display: 'none',
            },
            footerActionText: {
              display: 'none',
            },
            footerActionLink: {
              display: 'none',
            },
            footerPages: {
              display: 'none',
            },
            footerPagesLink: {
              display: 'none',
            },
            formFieldErrorText: {
              fontSize: '0.75rem',
              color: 'var(--destructive)',
              marginTop: '0.25rem',
            },
            alert: {
              background: 'oklch(0.58 0.22 25 / 0.1)',
              border: '1px solid var(--destructive)',
              borderRadius: '0.5rem',
              padding: '0.75rem',
              marginBottom: '1rem',
            },
            alertText: {
              fontSize: '0.875rem',
              color: 'var(--destructive)',
            },
            otpCodeFieldInput: {
              background: 'var(--background)',
              border: '1px solid var(--border)',
              borderRadius: '0.5rem',
              fontSize: '1.125rem',
              color: 'var(--foreground)',
              '&:focus': {
                borderColor: 'var(--primary)',
                boxShadow: '0 0 0 3px oklch(0.48 0.18 285 / 0.2)',
              },
            },
          },
          layout: {
            socialButtonsPlacement: 'top',
            socialButtonsVariant: 'blockButton',
            logoPlacement: 'none',
          },
          variables: {
            colorPrimary: 'oklch(0.48 0.18 285)',
            colorDanger: 'oklch(0.58 0.22 25)',
            colorSuccess: 'oklch(0.65 0.18 140)',
            colorWarning: 'oklch(0.70 0.18 55)',
            colorTextOnPrimaryBackground: 'oklch(0.99 0 0)',
            colorTextSecondary: 'var(--muted-foreground)',
            colorBackground: 'var(--background)',
            colorInputBackground: 'var(--background)',
            colorInputText: 'var(--foreground)',
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
            fontWeight: {
              normal: '400',
              medium: '500',
              semibold: '600',
              bold: '700',
            },
            borderRadius: '0.5rem',
            spacingUnit: '1rem',
          },
        }}
        signUpUrl="/auth/sign-up"
        fallbackRedirectUrl="/app"
      />

      {/* Custom Footer */}
      <div className="text-center text-sm text-muted-foreground">
        Don't have an account?{' '}
        <Link
          to="/auth/sign-up"
          className="text-primary font-semibold hover:text-primary/80 transition-colors"
        >
          Sign up for free
        </Link>
      </div>
    </div>
  )
}
